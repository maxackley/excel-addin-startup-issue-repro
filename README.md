# Excel Repro Add-in

A simple Excel add-in for reproducing issues with startup behavior.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install development certificates:
   ```bash
   npx office-addin-dev-certs install
   ```

3. Start the development server:
   ```bash
   npm run start
   ```

4. Sideload the add-in in Excel:
   - Open Excel
   - Go to Insert > Add-ins > My Add-ins
   - Click "Upload My Add-in"
   - Select the `manifest.xml` file

## Usage

1. Once loaded, you'll see a "Repro" tab in the Excel ribbon
2. Click "Show Taskpane" to set the startup behavior to load the add-in next time the workbook is opened
3. Reopen the workbook and note the add-in (HTML and JS) loads without any interaction
4. Download the workbook, unzip, edit the webextension XML file to use lowercase reference IDs, rezip, and reupload.
5. Reopen the workbook and note the add-in will not load unless the task pane is opened.
