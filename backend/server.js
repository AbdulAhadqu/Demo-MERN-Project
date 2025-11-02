require('dotenv').config();
// const express = require('express');
// const React = require('react');
// const { Document, Page, Text, Link, renderToStream } = require('@react-pdf/renderer');



const app = require('./src/app');
const connectDB = require('./src/config/database');
const logger = require('./src/utils/logger');

const PORT = process.env.PORT || 3000;

// const Component = React.createElement(Document, null,
//     React.createElement(Page, { style: { padding: 40 } },
//       React.createElement(Text, { 
//         style: { fontSize: 20, marginBottom: 20 } 
//       }, 'Abdul Ahad Qureshi'),
//       React.createElement(Link, { src: 'https://github.com/AbdulAhadqu' },
//         React.createElement(Text, null, 'My GitHub Profile')
//       )
//     )
//   );
// Connect to database
connectDB();
app.get('/',(req, res )=>{
  // res.send("Hello World")
  console.log(req)
  res.json({result : req.method})
})

// app.get('/generate-pdf', async (req, res) => {
//   try {
//     res.setHeader('Content-Type', 'application/pdf');
//     res.setHeader('Content-Disposition', 'attachment; filename="portfolio.pdf"');
    
//     // Method A: Direct pipe (if synchronous)
//     // const pdfStream = renderToStream(React.createElement(pdfComponent));
//     // pdfStream.pipe(res);
    
//     // Method B: If it returns a promise
//     const pdfStream = await renderToStream(React.createElement(Component));
//     pdfStream.pipe(res);
    
//   } catch (error) {
//     console.error('PDF generation error:', error);
//     res.status(500).send('Error generating PDF');
//   }
// });
// Start server
const server = app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  logger.error('Unhandled Promise Rejection:', err);
  server.close(() => {
    process.exit(1);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception:', err);
  process.exit(1);
});
