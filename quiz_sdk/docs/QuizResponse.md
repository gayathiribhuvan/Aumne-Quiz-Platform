# QuizResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**title** | **str** |  | 
**id** | **int** |  | 
**questions** | [**List[QuestionResponse]**](QuestionResponse.md) |  | 

## Example

```python
from openapi_client.models.quiz_response import QuizResponse

# TODO update the JSON string below
json = "{}"
# create an instance of QuizResponse from a JSON string
quiz_response_instance = QuizResponse.from_json(json)
# print the JSON string representation of the object
print(QuizResponse.to_json())

# convert the object into a dict
quiz_response_dict = quiz_response_instance.to_dict()
# create an instance of QuizResponse from a dict
quiz_response_from_dict = QuizResponse.from_dict(quiz_response_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


