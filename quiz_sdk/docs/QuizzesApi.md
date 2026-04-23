# openapi_client.QuizzesApi

All URIs are relative to *http://localhost*

Method | HTTP request | Description
------------- | ------------- | -------------
[**attempt_quiz_quizzes_quiz_id_attempt_post**](QuizzesApi.md#attempt_quiz_quizzes_quiz_id_attempt_post) | **POST** /quizzes/{quiz_id}/attempt | Attempt Quiz
[**create_quiz_quizzes_post**](QuizzesApi.md#create_quiz_quizzes_post) | **POST** /quizzes/ | Create Quiz
[**get_quiz_questions_quizzes_quiz_id_questions_get**](QuizzesApi.md#get_quiz_questions_quizzes_quiz_id_questions_get) | **GET** /quizzes/{quiz_id}/questions | Get Quiz Questions
[**read_quizzes_quizzes_get**](QuizzesApi.md#read_quizzes_quizzes_get) | **GET** /quizzes/ | Read Quizzes


# **attempt_quiz_quizzes_quiz_id_attempt_post**
> AttemptResponse attempt_quiz_quizzes_quiz_id_attempt_post(quiz_id, attempt_create)

Attempt Quiz

### Example


```python
import openapi_client
from openapi_client.models.attempt_create import AttemptCreate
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
    api_instance = openapi_client.QuizzesApi(api_client)
    quiz_id = 56 # int | 
    attempt_create = openapi_client.AttemptCreate() # AttemptCreate | 

    try:
        # Attempt Quiz
        api_response = api_instance.attempt_quiz_quizzes_quiz_id_attempt_post(quiz_id, attempt_create)
        print("The response of QuizzesApi->attempt_quiz_quizzes_quiz_id_attempt_post:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling QuizzesApi->attempt_quiz_quizzes_quiz_id_attempt_post: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **quiz_id** | **int**|  | 
 **attempt_create** | [**AttemptCreate**](AttemptCreate.md)|  | 

### Return type

[**AttemptResponse**](AttemptResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successful Response |  -  |
**422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **create_quiz_quizzes_post**
> QuizResponse create_quiz_quizzes_post(quiz_create)

Create Quiz

### Example


```python
import openapi_client
from openapi_client.models.quiz_create import QuizCreate
from openapi_client.models.quiz_response import QuizResponse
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
    api_instance = openapi_client.QuizzesApi(api_client)
    quiz_create = openapi_client.QuizCreate() # QuizCreate | 

    try:
        # Create Quiz
        api_response = api_instance.create_quiz_quizzes_post(quiz_create)
        print("The response of QuizzesApi->create_quiz_quizzes_post:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling QuizzesApi->create_quiz_quizzes_post: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **quiz_create** | [**QuizCreate**](QuizCreate.md)|  | 

### Return type

[**QuizResponse**](QuizResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successful Response |  -  |
**422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **get_quiz_questions_quizzes_quiz_id_questions_get**
> List[QuestionResponse] get_quiz_questions_quizzes_quiz_id_questions_get(quiz_id)

Get Quiz Questions

### Example


```python
import openapi_client
from openapi_client.models.question_response import QuestionResponse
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
    api_instance = openapi_client.QuizzesApi(api_client)
    quiz_id = 56 # int | 

    try:
        # Get Quiz Questions
        api_response = api_instance.get_quiz_questions_quizzes_quiz_id_questions_get(quiz_id)
        print("The response of QuizzesApi->get_quiz_questions_quizzes_quiz_id_questions_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling QuizzesApi->get_quiz_questions_quizzes_quiz_id_questions_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **quiz_id** | **int**|  | 

### Return type

[**List[QuestionResponse]**](QuestionResponse.md)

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

# **read_quizzes_quizzes_get**
> List[QuizSimpleResponse] read_quizzes_quizzes_get(skip=skip, limit=limit)

Read Quizzes

### Example


```python
import openapi_client
from openapi_client.models.quiz_simple_response import QuizSimpleResponse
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
    api_instance = openapi_client.QuizzesApi(api_client)
    skip = 0 # int |  (optional) (default to 0)
    limit = 100 # int |  (optional) (default to 100)

    try:
        # Read Quizzes
        api_response = api_instance.read_quizzes_quizzes_get(skip=skip, limit=limit)
        print("The response of QuizzesApi->read_quizzes_quizzes_get:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling QuizzesApi->read_quizzes_quizzes_get: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **skip** | **int**|  | [optional] [default to 0]
 **limit** | **int**|  | [optional] [default to 100]

### Return type

[**List[QuizSimpleResponse]**](QuizSimpleResponse.md)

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

