import ratelimit from "../config/upstash.js";

const rateLimiter = async(req, res, next) => {

    try{
        const identifier = req.ip || "anonymous";
        const {success} = await ratelimit.limit(identifier);
        if(!success) {
            res.status(429).json({message: "too many request, try again later"});
            return;
        }
        next();
    } catch(error){
        console.log("Rate Limit error", error);
        next(error);
    }
}

export default rateLimiter;


