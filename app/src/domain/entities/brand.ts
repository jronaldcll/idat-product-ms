import { Entity } from 'src/core/entities/entity';

interface BrandProps {
  id?: string;
  name?: string;
}


export class Brand extends Entity<BrandProps> {
  constructor(props: BrandProps) {
    super(props);
  }

  get id(): string {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }
}