import storeApi from "~/store/api";
import api from "~/product/api";

import Listing from "./listing";

export default async function StoreLayout({children}: {children: React.ReactNode}) {
  const [store, products] = await Promise.all([storeApi.fetch(), api.list()]);

  return (
    <>
      <Listing menuImage={store.menu} menuItems={store.menuItems} products={products} />
      {children}
    </>
  );
}
//actualizacion