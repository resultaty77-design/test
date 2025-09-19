const axios = require('axios').default;
const fs = require('fs').promises;
const path = require('path');

module.exports = class checkUpdate {
    constructor() {
    }

    async resetAcct() {
        // The work of this method is to reset the details of the user ie. apiKey,

        let reset = {
            "apiKey": null,
            "owner": null
        }



        // Define the file path
        const filePath = path.join(__dirname, 'website/login/key.json');


        // Write the updated data back to the file
        await fs.writeFile(filePath, JSON.stringify(reset, null, 2));

        console.log("Acct reset successfully")


    }

    async exitBots() {
        // This method would signal the server to shutdown all bots
        await axios.get("http://localhost:3000/exitBots")
    }

    async deleteOldhumans() {
        // This method would delete every file created and saved in bot/WIRE_FRAME/humans

        const humansDir = path.join(__dirname, 'bot/WIRE_FRAME/humans');

        try {
            // Get the list of files and directories in the humans directory
            const files = await fs.readdir(humansDir);

            // Loop through each file and directory
            for (const file of files) {
                const filePath = path.join(humansDir, file);

                // Check if it's a file or directory
                const stat = await fs.stat(filePath);
                if (stat.isFile()) {
                    // If it's a file, delete it
                    await fs.unlink(filePath);
                } else {
                    // If it's a directory, recursively delete it
                    await fs.rmdir(filePath, { recursive: true });
                }
            }

            console.log("Old humans deleted successfully");
        } catch (error) {
            console.error("Error deleting old humans:", error);
        }
    }

    async checkNow() {
        // get the current name and version of local copy

        //reset account
        await this.resetAcct();
        await this.deleteOldhumans();

        // Define the file path
        const filePath = path.join(__dirname, 'about.json');
        // Read the existing content of the file
        const localInfo = await fs.readFile(filePath, 'utf8');
        // Parse the existing content as JSON
        const localData = JSON.parse(localInfo);

        // remote path to the stable version
        const remotePath = "https://okecbot.com/download/about.json";

        // container to save remote response
        let remoteData = [];
        try {

            await axios.get(remotePath).then(response => {
                remoteData = response.data;
            })

            // compare the 2 object if they have similar keys and value that means latest version else, update
            const isUpdated = JSON.stringify(localData) === JSON.stringify(remoteData);

            if (isUpdated) {
                console.log("Local version is up to date.");
                return "active"
            } else {
                console.log("A newer version is available. pls update");
                return "outdated";
            }


        } catch (e) {
            return "network"
        }

    }
}
