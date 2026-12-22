import { Account, Client, DocumentsDB } from "appwrite"


 export const client = new Client().
 setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID)
 .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)

 const account = new Account(client)

 const documentDb = new DocumentsDB(client)

 export {account,documentDb}