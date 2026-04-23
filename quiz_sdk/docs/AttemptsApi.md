# openapi_client.AttemptsApi

All URIs are relative to *http://localhost*

Method | HTTP request | Description
------------- | ------------- | -------------
[**read_attempts_attempts_get**](AttemptsApi.md#read_attempts_attempts_get) | **GET** /attempts/ | Read Attempts


# **read_attempts_attempts_get**
> List[AttemptResponse] read_attempts_attempts_get(skip=skip, limit=limit)

Read Attempts

### Example


```python
import openapi_client
from openapi_client.models.attempt_response import AttemptResponse
from openapi_client.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to http://localhost
# See configuration.py for a list of all supported configuration parameters.
configuration = openapi_client.Configuration(
    host = "http://localhost"
)


# Enter a context with an instance of the API client
with openapi_client.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = openapi_client.AttemptsApi(api_client)
    skip = 0 # int |  (optional) (default to 0)
    limit = 100 # int |  (optional) (default to 100)

    try:
        # Read Attempts
        api_response = api_instance.read_attempts_attempts_get(skip=skip, limit=limit)
        print("The response of AttemptsApi->read_attempts_attempts_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AttemptsApi->read_attempts_attempts_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **skip** | **int**|  | [optional] [default to 0]
 **limit** | **int**|  | [optional] [default to 100]

### Return type

[**List[AttemptResponse]**](AttemptResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successful Response |  -  |
**422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

