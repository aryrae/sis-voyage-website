import { View, metadataFor, staticParams } from "../../../shell";
type Props = { params: Promise<{ slug?: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => staticParams("fr");
export const generateMetadata = (props: Props) => metadataFor("fr", props);
export default function Page({ params }: Props) {
  return <View lang="fr" params={params} />;
}
