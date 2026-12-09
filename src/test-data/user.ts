
import {env} from '../config/env.config';

export const user ={
admin :{
    username : env.qaUsername,
    password : env.qaPassword
} ,

invalidUser :{
    username : "invalidUser",
    password : "invalidPassword"     
}
};
