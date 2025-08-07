import { Response } from "express"

const successResponse = async(res: Response, statusCode: number, data: string | [] | object, message?:string): Promise<void> => {

    res.status(statusCode).json({

        status: "success",
        success: true,
        message,
        data,
    })

}

export default successResponse;