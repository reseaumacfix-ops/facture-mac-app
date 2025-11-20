README - Facture macOS Electron build (printToPDF)
-------------------------------------------------
This project creates a macOS .app using Electron and uses the native printToPDF API
(no external html2pdf library required), which works inside the packaged app.

How to build locally on macOS:
  1. unzip the project
  2. cd into the folder
  3. npm install
  4. npm start        # to test the app
  5. npm run build    # to create a signed/unsigned .app (requires macOS)

When you run the app and click 'Télécharger PDF', the app will create a PDF file on your Desktop.
