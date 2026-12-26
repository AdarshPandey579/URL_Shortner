import shortURLModel from "../model/shortURL.model.js";
import { generateRandomString } from "../utils/helper.js";

const create = async (originalUrl, userId) =>{
    // userId and URL already exists 
    const existingURL = await shortURLModel.findOne({ originalUrl, userId });
    if (existingURL) {
        return existingURL.shortUrl;
    }

    // not exist create it
    const shortUrl = generateRandomString(7);
    const newShortURL = new shortURLModel({
        originalUrl,
        shortUrl,
        userId
    });
    await newShortURL.save();
    return shortUrl;
}


const get = async (id) => {
    return await shortURLModel.findOne({ shortUrl: id });
};

export default { create , get };