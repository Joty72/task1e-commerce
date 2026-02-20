const ImageKit = require("@imagekit/nodejs");
const imagekit = new ImageKit({
    privateKey: process.env.IMAGE_KIT_PRIVATEKEY //ya muje imagekit me developers option se mile gee
})
async function uploadFile(buffer){
    const result = await imagekit.files.upload({
        file: buffer.toString("base64"),
        fileName: "image.jpg"
    })
    return result;
//ya function kya kare ga ek buffer args me e gaa or phr us buffer kee help se ham imagekit pe image upoad karen ge phr image kit jo result return karta he use hum return karaden ge

}
module.exports = uploadFile;