import * as chrono from "chrono-node";

const extractText = (message: string): string | null => {

    try {

        const parsedResults = chrono.parse(message as string);

        const parsedData = parsedResults[0];

        const parsedText = parsedData?.text;

        const parsedIndex = parsedData?.index;

        const beforeTimeText = message?.slice(0, parsedIndex);

        const afterTimeText = message?.slice(parsedIndex + parsedText.length);

        return `${beforeTimeText} ${afterTimeText?.trim()}`;

    } catch (error) {

        console.log(error);
        return null;

    }

}

export default extractText;