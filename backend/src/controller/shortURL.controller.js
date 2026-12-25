import shortURLService from "../services/shortURL.sevices.js";

const shortenURL = async (req, res) => {
    const { originalUrl } = req.body;
    const shortUrl = await shortURLService.create(originalUrl);
    res.status(201).json({ shortUrl });
};

const redirectToOriginalURL = async (req, res) => {
    const { id } = req.params;
    const url = await shortURLService.get(id);
    if (url) {
        res.redirect(url.originalUrl);
    } else {
        res.status(404).json({ message: "Short URL not found" });
    }
};

export default { shortenURL, redirectToOriginalURL };