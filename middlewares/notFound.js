import { StatusCodes } from "http-status-codes"

export const notFound = (req, res) => {
    res.status(StatusCodes.NOT_FOUND).json({msg:  `Requested Route, ${req.originalUrl} Does Not Exist`})
}