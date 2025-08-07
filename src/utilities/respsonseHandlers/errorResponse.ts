import { Response } from "express"

const errorResponse = async(res: Response, statusCode: number, data: string | [] | object, message?:string): Promise<void> => {

    res.status(statusCode).json({

        status: "failed",
        success: false,
        message,
        data,
    })

}

export default errorResponse;