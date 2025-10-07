
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function main(){
    const completion = await  groq.chat.completions.create ({
        model: "llama-3.3-70b-versatile",
        // temperature: 1,
        // top_p: 0.2,
        // stop: 'ga',
        // max_completion_tokens: 1000,
        // frequency_penalty: 0,
        // presence_penalty: 0,
        response_format: { type: "json_object" }, //stru

        messages: [
            {
                role: "system",
                content: `You are a helpful assistant that translates user requests into JSON.

               
                // in valid JSON structure.
                // example: {"sentiment": "Negative"}`
            },
            {
                //Every object in this array is a message - Has roles like "user", "system", "assistant"
                role: "user",
                content: "What is current weather in toronto?",
            }
        ]

    })
    // console.log(completion.choices[0].message.content);
    console.log(JSON.parse(completion.choices[0].message.content)) //coverting json string to javaScript object
};


main();