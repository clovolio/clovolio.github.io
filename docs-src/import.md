# Spreadsheet import

If you already track your money in a spreadsheet, bring the history in. Go to **Accounts → Import from a spreadsheet**; it is also offered before your first check-in.

![Import from a spreadsheet, step 1: an example sheet, example files, file upload and paste box](/assets/docs/import.png "The first step shows what the sheet should look like.")

## Steps

1. Upload an `.xlsx` or `.csv` file, or paste rows from Google Sheets. The first step shows an example and offers two example `.csv` files (one row per month, or months as columns) to start from.
2. Map the columns. A live preview shows the first rows as Clovolio reads them.
3. Check the preview: months, new platforms and holdings, totals, and rows that could not be read.
4. Check the rates. A table shows each month's own rates where Clovolio found them. Fill in the empty ones and correct any; each month keeps its own rates.
5. Import. The months are saved as "Imported".

Mappings can be saved for next time.

## Layouts

| Layout | Shape |
| --- | --- |
| Long | One row per holding per month, with columns Month, Platform, Holding, Amount, Unit and Class (optional). |
| Wide | One row per holding, with months as columns. |

## Where rates come from

- Currencies use ECB reference rates for each month.
- Coins use price history, which needs `COINGECKO_API_KEY` and covers about the last year.
- USD stablecoins without history start at that month's USD rate.
- Anything else you type in the rates step.
