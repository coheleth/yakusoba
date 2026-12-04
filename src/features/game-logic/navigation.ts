import { useNavigate } from "react-router";

export const navigation = {
  goTo: (_path: string) => {},
};

export const Navigator = () => {
  navigation.goTo = useNavigate();
  return null;
};
