const { BlobServiceClient } = require('@azure/storage-blob');

module.exports = async function (context, req) {
    try {
        const name = req.query.name;

        if (!name) {
            context.res = {
                status: 400,
                body: { erreur: "Nom du conteneur manquant" }
            };
            return;
        }

        const client = BlobServiceClient.fromConnectionString(
            process.env.STORAGE_CONNECTION_STRING
        );

        const container = client.getContainerClient(name);
        const result = await container.createIfNotExists();

        context.res = {
            status: result.succeeded ? 201 : 200,
            body: {
                message: result.succeeded
                    ? `Conteneur ${name} créé avec succès`
                    : `Conteneur ${name} déjà existant`
            }
        };

    } catch (err) {
        context.res = {
            status: 500,
            body: { erreur: err.message }
        };
    }
};
