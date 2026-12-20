
interface Post {
  id: string;
  title: string;
}

export class PostObj {
  constructor(
    public url: string | URL,
    public posts?: Post[],
    public post?: Post,
  ) {}
}
