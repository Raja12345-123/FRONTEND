// interface UsePrintOptions {
//   title?: string;
//   customStyles?: string;
//   closeAfterPrint?: boolean;
// }

// export const usePrint = () => {
//   const print = (htmlStrings: string[], options: UsePrintOptions = {}) => {
//     const {
//       title = "Print Preview",
//       customStyles = "",
//       closeAfterPrint = false,
//     } = options;

//     // Wrap HTMLs in page container
//     const content = htmlStrings
//       .map((html) => `<div class="print-page">${html}</div>`)
//       .join("");

//     const printWindow = window.open("", "_blank", "width=800,height=600");

//     if (printWindow) {
//       printWindow.document.write(`
//         <html>
//           <head>
//             <title>${title}</title>
//             <!-- TailwindCSS for styling -->
//             <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
//             <style>
//               @page {
//                 size: A4 portrait;
//                 margin: 0;
//               }

//               html, body {
//                 width: 100%;
//                 height: 100%;
//                 margin: 0;
//                 padding: 0;
//               }

//               .print-page {
//                 width: 100vw;
//                 height: 100vh;
//                 display: flex;
//                 justify-content: center;
//                 align-items: center;
//                 page-break-after: always;
//               }

//               .print-page img {
//                 width: 80%;
//                 height: auto;
//                 object-fit: cover;
//               }

//               @media print {
//                 body * {
//                   visibility: hidden;
//                 }
//                 .print-page, .print-page * {
//                   visibility: visible;
//                 }
//               }

//               ${customStyles} /* inject custom styles */
//             </style>
//           </head>
//           <body>
//             ${content} <!-- rendered HTML pages -->
//           </body>
//         </html>
//       `);

//       printWindow.document.close();

//       printWindow.onload = () => {
//         setTimeout(() => {
//           printWindow.focus();
//           printWindow.print(); // trigger print
//           if (closeAfterPrint) printWindow.close(); // close window if enabled
//         }, 500); // delay for render
//       };
//     }
//   };

//   return { print }; // expose print method
// };

interface UsePrintOptions {
  title?: string;
  customStyles?: string;
  closeAfterPrint?: boolean;
}

export const usePrint = () => {
  const print = (htmlStrings: string[], options: UsePrintOptions = {}) => {
    const {
      title = "Print Preview",
      customStyles = "",
      closeAfterPrint = false,
    } = options;

    const content = htmlStrings.join("");

    const printWindow = window.open("", "_blank", "width=1200,height=800");

    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>${title}</title>
            <style>
              * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
              }

              @page {
                size: A4 landscape;
                margin: 0.5in;
              }

              html, body {
                width: 100% !important;
                height: 100% !important;
                margin: 0 !important;
                padding: 0 !important;
                font-family: Arial, sans-serif;
              }

              body {
                background: white !important;
              }

              .print-page {
                width: 100% !important;
                max-width: 100% !important;
                margin: 0 !important;
                padding: 0 !important;
                display: block !important;
                /* Remove any centering */
                justify-content: unset !important;
                align-items: unset !important;
                height: auto !important;
                min-height: unset !important;
              }

              .print-content {
                width: 100% !important;
                max-width: 100% !important;
                display: block !important;
              }

              ${customStyles}

              @media print {
                body * {
                  visibility: hidden;
                }
                
                .print-page, .print-page * {
                  visibility: visible;
                }

                .print-page {
                  width: 100% !important;
                  max-width: 100% !important;
                  display: block !important;
                  margin: 0 !important;
                  padding: 0 !important;
                }
              }
            </style>
          </head>
          <body>
            <div class="print-page">
              ${content}
            </div>
          </body>
        </html>
      `);

      printWindow.document.close();

      printWindow.onload = () => {
        setTimeout(() => {
          printWindow.focus();
          printWindow.print();
          if (closeAfterPrint) printWindow.close();
        }, 1000);
      };
    }
  };

  return { print };
};
