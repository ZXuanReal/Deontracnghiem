import argparse
import json
import sqlite3
from pathlib import Path


TABLES = (
    "Subject",
    "Chapter",
    "Question",
    "Option",
    "ExamAttempt",
    "AttemptAnswer",
)


def main() -> None:
    prisma_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser()
    parser.add_argument("output", type=Path, help="Local JSON export path")
    parser.add_argument(
        "--database",
        type=Path,
        default=prisma_dir / "dev.db",
        help="SQLite database path (defaults to dev.db)",
    )
    args = parser.parse_args()

    database_uri = f"{args.database.resolve().as_uri()}?mode=ro"
    with sqlite3.connect(database_uri, uri=True) as connection:
        connection.row_factory = sqlite3.Row
        export = {}
        for table in TABLES:
            rows = connection.execute(f'SELECT * FROM "{table}" ORDER BY id')
            export[table] = [dict(row) for row in rows]

    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(
        json.dumps(export, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print(
        json.dumps(
            {
                "output": str(args.output.resolve()),
                "counts": {table: len(export[table]) for table in TABLES},
            },
            ensure_ascii=False,
        )
    )


if __name__ == "__main__":
    main()
