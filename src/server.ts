import app from "./app";
import { env } from "./config/env";


app.listen(env.PORT, () => {
    console.log(`Athena is running on http://localhost:${env.PORT}`);
    console.log(`Open ai configured, key ${!!env.OPENAI_API_KEY}`);
});

