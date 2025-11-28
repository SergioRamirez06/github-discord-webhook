import { GitHubIssuesPayload, GitHubStartPayload } from '../../interface';



export class GitHubService {

    public onStart ( payload: GitHubStartPayload ): string {


        const { starred_at, sender, repository, action  } = payload;

        return `${ starred_at }: user ${ sender.login } ${ action } start on ${ repository.full_name } `
    }

    public onIssues( payload: GitHubIssuesPayload): string {

        const { action, issue } = payload;

        if (action === 'closed') {
            return `La issue ${ issue.user.login } ha sido cerrada`;
        }

        if (action === 'opened') {
            return `El titulo ha sido creada ${issue.title}`;
        }

          if( action === 'reopened' ) {
            return `La issue ${ issue.user.login } ha sido reabierta`
        }

        return `Acción desconocida: ${action}`

    }
}