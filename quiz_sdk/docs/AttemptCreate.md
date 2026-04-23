# AttemptCreate


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**user_name** | **str** |  | 
**quiz_id** | **int** |  | 
**answers** | **List[str]** |  | 

## Example

```python
from openapi_client.models.attempt_create import AttemptCreate

# TODO update the JSON string below
json = "{}"
# create an instance of AttemptCreate from a JSON string
attempt_create_instance = AttemptCreate.from_json(json)
# print the JSON string representation of the object
print(AttemptCreate.to_json())

# convert the object into a dict
attempt_create_dict = attempt_create_instance.to_dict()
# create an instance of AttemptCreate from a dict
attempt_create_from_dict = AttemptCreate.from_dict(attempt_create_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


