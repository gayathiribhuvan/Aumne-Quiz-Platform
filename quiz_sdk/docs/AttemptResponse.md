# AttemptResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**user_name** | **str** |  | 
**quiz_id** | **int** |  | 
**id** | **int** |  | 
**score** | **int** |  | 

## Example

```python
from openapi_client.models.attempt_response import AttemptResponse

# TODO update the JSON string below
json = "{}"
# create an instance of AttemptResponse from a JSON string
attempt_response_instance = AttemptResponse.from_json(json)
# print the JSON string representation of the object
print(AttemptResponse.to_json())

# convert the object into a dict
attempt_response_dict = attempt_response_instance.to_dict()
# create an instance of AttemptResponse from a dict
attempt_response_from_dict = AttemptResponse.from_dict(attempt_response_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


