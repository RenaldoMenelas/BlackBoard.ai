import pdfParse from 'pdf-parse';

export const config = {
    api: {
        bodyParser: false, // Disable the default body parser
    },
};

// Helper function to parse the PDF buffer from the raw request
const getPdfBuffer = async (req) => {
    const chunks = [];
    return new Promise((resolve, reject) => {
        req.on('data', chunk => chunks.push(chunk));
        req.on('end', () => resolve(Buffer.concat(chunks)));
        req.on('error', reject);
    });
};


export default async function handler(req, res) {
    if (req.method === 'POST') {
        try {
            const pdfBuffer = await getPdfBuffer(req); // Get PDF buffer directly from the request

            const data = await pdfParse(pdfBuffer); // Extract text from the PDF
            const extractedText = data.text; // This is the extracted text

            // Here you can store the extractedText in a database
            // For example: await saveToDatabase(extractedText);

            res.status(200).json({ text: extractedText });
        } catch (error) {
            console.error("Error extracting text from PDF:", error);
            res.status(500).json({ error: 'Failed to extract text from PDF' });
        }
    } else {
        res.status(405).json({ message: 'Method Not Allowed' });
    }
}
