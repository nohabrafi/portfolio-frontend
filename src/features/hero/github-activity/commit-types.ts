export type Commit = {
    sha: string,
    message: string,
    author: string,
    date: string,
    url: string,
    avatarUrl: string | null,
    username: string | null
}

export type CommitGroup = {
    date: string,
    commits: Commit[]
}