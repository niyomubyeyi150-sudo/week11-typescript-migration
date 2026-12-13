import { createAction } from "@reduxjs/toolkit";

// Shared action used when the user logs out.
export const loggedOut = createAction("session/loggedOut");
