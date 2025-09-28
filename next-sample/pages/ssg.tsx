import { NextPage, GetStaticProps, NextPageContext } from "next";
import Head from "next/head";

type SSGProps = {
    message: string;
}

const SSG: NextPage<SSGProps> = (props) => {

    const {message} = props;

    return (
        <div>
            <Head>
                <title>SSG Page</title>
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <main className="flex min-h-screen flex-col items-center justify-center p-24">
                <p className="text-lg text-center">
                    This page is statically generated at build time using Next.js SSG.
                </p>
                <p>{message}</p>
            </main>
        </div>
    );
};

export const getStaticProps: GetStaticProps<SSGProps> = async (context) => {
    const timestamp = new Date().toLocaleString();
    const message = `This page was 生成 at: ${timestamp}`;
    console.log(message);
    return {
        props: {
            message,
        },
    };
};

export default SSG;