import { JSXElement } from "solid-js";
import { Component } from "solid-js/types/server/rendering.js";
import { Header } from "./Header";
import { useTitle } from "../contexts/TitleContext";
import { Title } from "@solidjs/meta";

type Props = {
  children?: JSXElement;
}

export const Layout: Component<Props> = (props: Props) => {
  const { title } = useTitle();
  return (
    <>
      <Title>{title()}</Title>
      <Header />
      {props.children}
    </>
  );
};
