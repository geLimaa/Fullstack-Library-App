export default function validateBook(req, res, next){
  const { title, author } = req.body;

  if(title == "" || title == undefined){
    return res.status(400).json(
      {
        error: "Title is undefined or empty, please verify it"
      }
    )
  }

  if(author == "" || author == undefined){
    return res.status(400).json(
      {
        error: "Author is undefined or empty, please verify it"
      }
    )
  }

  next();
}