"""
Data pipeline — starter script for demo.
Fetches user data from the Java API and transforms it.
"""
import requests
import pandas as pd
from typing import Optional


API_BASE_URL = "http://localhost:8080/api/v1"


def fetch_users(limit: int = 100) -> list[dict]:
    """Fetch users from the backend API."""
    response = requests.get(f"{API_BASE_URL}/users", params={"limit": limit}, timeout=30)
    response.raise_for_status()
    return response.json()


def transform_users(raw_users: list[dict]) -> pd.DataFrame:
    """Transform raw user data into a clean DataFrame."""
    df = pd.DataFrame(raw_users)
    # TODO: Add transformations during demo
    return df


def generate_report(df: pd.DataFrame, output_path: str = "output/user_report.csv") -> None:
    """Generate a CSV report from the DataFrame."""
    df.to_csv(output_path, index=False)
    print(f"Report saved to {output_path}")


if __name__ == "__main__":
    users = fetch_users()
    df = transform_users(users)
    generate_report(df)
