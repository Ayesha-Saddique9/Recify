const { GoogleGenAI } = require('@google/genai');

async function descGenerator(req, res) {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEN_API_KEY });
        console.log("Key loaded?", !!process.env.GEN_API_KEY);
        const { title, category, ingredients } = req.body;
        const recifyDescription = await ai.interactions.create({
            model: 'gemini-3.5-flash-lite',
            input: `write a short and attractive description in 2-3 sentences.
    Recipe Title:${title}
    Category: ${category}
    Ingredients: ${ingredients}
    Instructions:
 - Mention the recipe naturally.
- Consider the given category when writing,Don't use another category consider only given.
- Make the description suitable for that meal.
- Use the provided ingredients.
- Do not invent cooking times or unsupported details.`
        })
        res.status(201).json({
            message: "Description generated successfully!",
            description: recifyDescription.output_text
        })
    }
    catch (err) {
        console.error("Gemini Error", err)
        res.status(500).json({
            message: "Failed to generate response!"
        })
    }
}

module.exports = { descGenerator }