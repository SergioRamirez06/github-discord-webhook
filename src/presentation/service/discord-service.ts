import { envs } from "../../config";




export class DiscordService {

    private readonly discordWebHookURL = envs.DISCORD_WEBHOOK_URL;

    constructor(){}

    public async notify( message: string ) {

        const body = {
            content: message,
            embeds: [
                {
                    image: { 
                        url: 'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExd3Z3cWZjdmlnMW8wZ2pneTdzNzAydGV4b3Qxems4bnowZnhsMXVrcyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/du3J3cXyzhj75IOgvA/giphy.gif' 
                    }
                }
            ]
        };

        const resp = await fetch( this.discordWebHookURL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        })

        if( !resp.ok ) {
            console.log('Error en el mensaje de discord');
            return false;
        }

        

        return true

    }
}