export abstract class Entity<Props extends object> {
  protected props: Props;

  protected constructor(props: Props) {
    this.props = props;
  }

  public setProps(partial: Partial<Props>): void {
    Object.assign(this.props, partial);
  }
}