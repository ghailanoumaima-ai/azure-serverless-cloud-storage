const fs = require('fs');
const path = require('path');

module.exports = async function (context, req) {
    try {
        const filePath = path.join(
            __dirname, '../../frontend/index.html'
        );

        const html = fs.readFileSync(filePath, 'utf8');

        context.res = {
            status: 200,
            headers: {
                "Content-Type": "text/html; charset=utf-8"
            },
            body: html
        };

    } catch (err) {
        context.res = {
            status: 500,
            body: { erreur: err.message }
        };
    }
};
