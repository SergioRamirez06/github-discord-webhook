import { Request, Response } from "express";
import { GitHubService } from "../service/github-service";
import { DiscordService } from '../service/discord-service';



export class GitHubController {


    constructor(
        private readonly gitHubService = new GitHubService(),
        private readonly discordService = new DiscordService()
    ) {}

    webHookHandler = ( req: Request, res: Response ) => {

        const gitHubEvent = req.header('x-github-event') ?? 'Unknown';
        // const signatura = req.header('x-hub-signature-256') ?? 'Unknown';
        const payload = req.body;
        let message: string;

        switch ( gitHubEvent ) {
            case 'star':
                message = this.gitHubService.onStart(payload)
                break;
            
            case 'issues':
                message = this.gitHubService.onIssues(payload)
                break;
        
            default:
                message = `Unknown on ${ payload }`
                break;
        }

        this.discordService.notify(message)
        .then( () => res.status(202).json('acepted') )
        .catch( () => res.status(500).json({ error: 'Interl server error' }))
        
    }
}