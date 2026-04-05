name: api-review
description: Review the backend API for code quality and API desciplines.
---
1) The backend API are written in /api folder. The return response should consistent JSON response format and should be

{
  "success": true,
  "data": {},
  "error": null
}.

Use proper HTTP status codes:
200 (OK)
201 (Created)
400 (Bad Request)
401 (Unauthorized)
403 (Forbidden)
404 (Not Found)
500 (Internal Server Error)

2) The API should have proper error handling. If there is an error, it should return a JSON response with success: false and an appropriate error message.
3) The API should validate the input parameters and return a 400 Bad Request if the input is invalid.
4) The API should be well-documented with comments explaining the purpose of each endpoint and the expected input/output.
5) The API should follow RESTful principles, using appropriate HTTP methods
6) The API should be consistent in its naming conventions and structure. For example, if you have an endpoint for creating a user, it should be named /api/users and use the POST method.