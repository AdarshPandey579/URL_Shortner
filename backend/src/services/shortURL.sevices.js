import shortURLModel from "../model/shortURL.model.js";
import { generateRandomString } from "../utils/helper.js";

const create = async (originalUrl) =>{
    const shortUrl = generateRandomString(7);
    const newShortURL = new shortURLModel({
        originalUrl,
        shortUrl
    });
    await newShortURL.save();
    return shortUrl;
}


const get = async (id) => {
    return await shortURLModel.findOne({ shortUrl: id });
};

export default { create , get };