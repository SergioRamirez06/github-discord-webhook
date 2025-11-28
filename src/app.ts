import express from 'express'
import { envs } from './config';
import { GitHubController } from './presentation/github/controller';
import { GitHubSha256Middlewares } from './presentation/middlewares/github-sha256.middlewares';

( () => {
    main();
})()



function main() {

    const app = express();

    app.use( express.json() )
    app.use( GitHubSha256Middlewares.verifyGitHubSignatura )

    const controller = new GitHubController();

    app.post('/api/github', controller.webHookHandler )

    app.listen( envs.PORT, () => {
        console.log(`App runnig on port ${ envs.PORT }`)
    })
}