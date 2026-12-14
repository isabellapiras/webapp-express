import "dotenv/config";
import { auth, claimEquals } from "express-oauth2-jwt-bearer";

// Autenticazione: checkJwt verifica token reale creato da Auth0 e non scaduto,
// sennò 401
export const checkJwt = auth({
  issuerBaseURL: `https://${process.env.AUTH_DOMAIN}/`,
  audience: process.env.AUTH_AUDIENCE,
});

// Autorizzazione: chi fa la richiesta è un user registrato?
export const isOwner = claimEquals("sub", process.env.AUTH_OWNER_ID);
