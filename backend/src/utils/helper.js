import {nanoid} from "nanoid";

const generateRandomString = (length) => {
    return nanoid(length);
};

export {generateRandomString};