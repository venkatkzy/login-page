export const sessionKeys = {
  loggin: "isLoggedin",
  userName: "username",
  USERTOKEN: "userToken",
};

export interface User {
  username: string;
}

export interface ProjectProps {
  id: number;
  projectName: string;
  description: string;
  createdDate: string;
}