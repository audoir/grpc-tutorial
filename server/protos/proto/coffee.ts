import type * as grpc from '@grpc/grpc-js';
import type { MessageTypeDefinition } from '@grpc/proto-loader';

import type { CoffeeClient as _coffee_CoffeeClient, CoffeeDefinition as _coffee_CoffeeDefinition } from './coffee/Coffee';
import type { FlavorRequest as _coffee_FlavorRequest, FlavorRequest__Output as _coffee_FlavorRequest__Output } from './coffee/FlavorRequest';
import type { FlavorResponse as _coffee_FlavorResponse, FlavorResponse__Output as _coffee_FlavorResponse__Output } from './coffee/FlavorResponse';
import type { PriceRequest as _coffee_PriceRequest, PriceRequest__Output as _coffee_PriceRequest__Output } from './coffee/PriceRequest';
import type { PriceResponse as _coffee_PriceResponse, PriceResponse__Output as _coffee_PriceResponse__Output } from './coffee/PriceResponse';

type SubtypeConstructor<Constructor extends new (...args: any) => any, Subtype> = {
  new(...args: ConstructorParameters<Constructor>): Subtype;
};

export interface ProtoGrpcType {
  coffee: {
    Coffee: SubtypeConstructor<typeof grpc.Client, _coffee_CoffeeClient> & { service: _coffee_CoffeeDefinition }
    FlavorRequest: MessageTypeDefinition<_coffee_FlavorRequest, _coffee_FlavorRequest__Output>
    FlavorResponse: MessageTypeDefinition<_coffee_FlavorResponse, _coffee_FlavorResponse__Output>
    PriceRequest: MessageTypeDefinition<_coffee_PriceRequest, _coffee_PriceRequest__Output>
    PriceResponse: MessageTypeDefinition<_coffee_PriceResponse, _coffee_PriceResponse__Output>
  }
}

