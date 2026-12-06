#!/usr/bin/env python3
"""One-line entry for the make.fun bounty "The Late-for-Work Excuse".

The excuse: the alarm clock unionized, demanded overtime, and went on
strike — so the narrator had to negotiate with it for an hour before it
would let him leave the house. It turns the classic "alarm didn't go off"
excuse into a labour dispute, which is funnier and sharper than blaming
traffic or a pet.

This script does one thing: it writes that single line, exactly as-is,
to /output/entry.txt. No input, no network, no randomness — the same
bytes every time, using only the Python standard library.
"""
import os

LINE = "Sorry I'm late — my alarm clock unionized, demanded overtime, and went on strike, so I had to negotiate with it for an hour."

assert 90 <= len(LINE) <= 140, f"entry length {len(LINE)} outside 90-140"

def main():
    os.makedirs("/output", exist_ok=True)
    with open("/output/entry.txt", "w", encoding="utf-8") as f:
        f.write(LINE)

if __name__ == "__main__":
    main()
