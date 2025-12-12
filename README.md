# Excel Repro Add-in

A simple Excel add-in for reproducing issues with ribbon button states.

## Features

- **Button 1**: Always enabled. When clicked, it enables Button 2.
- **Button 2**: Disabled by default. Can be enabled by clicking Button 1.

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
2. Click "Enable Button 2" to enable the second button
3. Once enabled, you can click "Button 2"

## Purpose

This add-in is designed to be as simple as possible for reproducing issues with Office add-in ribbon button enabling/disabling functionality.