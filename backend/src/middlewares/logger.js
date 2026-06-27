export default function logger(req, res, next){

  const date = new Date().toLocaleString('pt-BR');

  if (req.url === '/favicon.ico'){
    return next();
  }
  
  console.log(`[${date}] - A new ${req.method} request received at ${req.url}`);

  next();
}