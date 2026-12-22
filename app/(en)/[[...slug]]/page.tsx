import { View, metadataFor, staticParams } from "../../shell";
type Props = { params: Promise<{ slug?: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => staticParams("en");
export const generateMetadata = (props: Props) => metadataFor("en", props);
export default function Page({ params }: Props) {
  return <View lang="en" params={params} />;
}
