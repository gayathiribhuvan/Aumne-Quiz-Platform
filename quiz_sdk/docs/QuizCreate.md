# QuizCreate


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**title** | **str** |  | 
**questions** | [**List[QuestionCreate]**](QuestionCreate.md) |  | 

## Example

```python
from openapi_client.models.quiz_create import QuizCreate

# TODO update the JSON string below
json = "{}"
# create an instance of QuizCreate from a JSON string
quiz_create_instance = QuizCreate.from_json(json)
# print the JSON string representation of the object
print(QuizCreate.to_json())

# convert the object into a dict
quiz_create_dict = quiz_create_instance.to_dict()
# create an instance of QuizCreate from a dict
quiz_create_from_dict = QuizCreate.from_dict(quiz_create_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


