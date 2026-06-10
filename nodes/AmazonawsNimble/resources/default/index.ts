import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Accept Eulas",
					"value": "Accept Eulas",
					"action": "Accept Eulas",
					"description": "Accept EULAs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/eula-acceptances"
						}
					}
				},
				{
					"name": "List Eula Acceptances",
					"value": "List Eula Acceptances",
					"action": "List Eula Acceptances",
					"description": "List EULA acceptances.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/eula-acceptances"
						}
					}
				},
				{
					"name": "Create Launch Profile",
					"value": "Create Launch Profile",
					"action": "Create Launch Profile",
					"description": "Create a launch profile.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/launch-profiles"
						}
					}
				},
				{
					"name": "List Launch Profiles",
					"value": "List Launch Profiles",
					"action": "List Launch Profiles",
					"description": "List all the launch profiles a studio.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/launch-profiles"
						}
					}
				},
				{
					"name": "Create Streaming Image",
					"value": "Create Streaming Image",
					"action": "Create Streaming Image",
					"description": "Creates a streaming image resource in a studio.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/streaming-images"
						}
					}
				},
				{
					"name": "List Streaming Images",
					"value": "List Streaming Images",
					"action": "List Streaming Images",
					"description": "<p>List the streaming image resources available to this studio.</p> <p>This list will contain both images provided by Amazon Web Services, as well as streaming images that you have created in your studio.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/streaming-images"
						}
					}
				},
				{
					"name": "Create Streaming Session",
					"value": "Create Streaming Session",
					"action": "Create Streaming Session",
					"description": "<p>Creates a streaming session in a studio.</p> <p>After invoking this operation, you must poll GetStreamingSession until the streaming session is in the <code>READY</code> state.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/streaming-sessions"
						}
					}
				},
				{
					"name": "List Streaming Sessions",
					"value": "List Streaming Sessions",
					"action": "List Streaming Sessions",
					"description": "Lists the streaming sessions in a studio.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/streaming-sessions"
						}
					}
				},
				{
					"name": "Create Streaming Session Stream",
					"value": "Create Streaming Session Stream",
					"action": "Create Streaming Session Stream",
					"description": "<p>Creates a streaming session stream for a streaming session.</p> <p>After invoking this API, invoke GetStreamingSessionStream with the returned streamId to poll the resource until it is in the <code>READY</code> state.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/streaming-sessions/{{$parameter[\"sessionId\"]}}/streams"
						}
					}
				},
				{
					"name": "Create Studio",
					"value": "Create Studio",
					"action": "Create Studio",
					"description": "<p>Create a new studio.</p> <p>When creating a studio, two IAM roles must be provided: the admin role and the user role. These roles are assumed by your users when they log in to the Nimble Studio portal.</p> <p>The user role must have the <code>AmazonNimbleStudio-StudioUser</code> managed policy attached for the portal to function properly.</p> <p>The admin role must have the <code>AmazonNimbleStudio-StudioAdmin</code> managed policy attached for the portal to function properly.</p> <p>You may optionally specify a KMS key in the <code>StudioEncryptionConfiguration</code>.</p> <p>In Nimble Studio, resource names, descriptions, initialization scripts, and other data you provide are always encrypted at rest using an KMS key. By default, this key is owned by Amazon Web Services and managed on your behalf. You may provide your own KMS key when calling <code>CreateStudio</code> to encrypt this data using a key you own and manage.</p> <p>When providing an KMS key during studio creation, Nimble Studio creates KMS grants in your account to provide your studio user and admin roles access to these KMS keys.</p> <p>If you delete this grant, the studio will no longer be accessible to your portal users.</p> <p>If you delete the studio KMS key, your studio will no longer be accessible.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2020-08-01/studios"
						}
					}
				},
				{
					"name": "List Studios",
					"value": "List Studios",
					"action": "List Studios",
					"description": "List studios in your Amazon Web Services accounts in the requested Amazon Web Services Region.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios"
						}
					}
				},
				{
					"name": "Create Studio Component",
					"value": "Create Studio Component",
					"action": "Create Studio Component",
					"description": "Creates a studio component resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/studio-components"
						}
					}
				},
				{
					"name": "List Studio Components",
					"value": "List Studio Components",
					"action": "List Studio Components",
					"description": "Lists the <code>StudioComponents</code> in a studio.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/studio-components"
						}
					}
				},
				{
					"name": "Delete Launch Profile",
					"value": "Delete Launch Profile",
					"action": "Delete Launch Profile",
					"description": "Permanently delete a launch profile.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/launch-profiles/{{$parameter[\"launchProfileId\"]}}"
						}
					}
				},
				{
					"name": "Get Launch Profile",
					"value": "Get Launch Profile",
					"action": "Get Launch Profile",
					"description": "Get a launch profile.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/launch-profiles/{{$parameter[\"launchProfileId\"]}}"
						}
					}
				},
				{
					"name": "Update Launch Profile",
					"value": "Update Launch Profile",
					"action": "Update Launch Profile",
					"description": "Update a launch profile.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/launch-profiles/{{$parameter[\"launchProfileId\"]}}"
						}
					}
				},
				{
					"name": "Delete Launch Profile Member",
					"value": "Delete Launch Profile Member",
					"action": "Delete Launch Profile Member",
					"description": "Delete a user from launch profile membership.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/launch-profiles/{{$parameter[\"launchProfileId\"]}}/membership/{{$parameter[\"principalId\"]}}"
						}
					}
				},
				{
					"name": "Get Launch Profile Member",
					"value": "Get Launch Profile Member",
					"action": "Get Launch Profile Member",
					"description": "Get a user persona in launch profile membership.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/launch-profiles/{{$parameter[\"launchProfileId\"]}}/membership/{{$parameter[\"principalId\"]}}"
						}
					}
				},
				{
					"name": "Update Launch Profile Member",
					"value": "Update Launch Profile Member",
					"action": "Update Launch Profile Member",
					"description": "Update a user persona in launch profile membership.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/launch-profiles/{{$parameter[\"launchProfileId\"]}}/membership/{{$parameter[\"principalId\"]}}"
						}
					}
				},
				{
					"name": "Delete Streaming Image",
					"value": "Delete Streaming Image",
					"action": "Delete Streaming Image",
					"description": "Delete streaming image.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/streaming-images/{{$parameter[\"streamingImageId\"]}}"
						}
					}
				},
				{
					"name": "Get Streaming Image",
					"value": "Get Streaming Image",
					"action": "Get Streaming Image",
					"description": "Get streaming image.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/streaming-images/{{$parameter[\"streamingImageId\"]}}"
						}
					}
				},
				{
					"name": "Update Streaming Image",
					"value": "Update Streaming Image",
					"action": "Update Streaming Image",
					"description": "Update streaming image.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/streaming-images/{{$parameter[\"streamingImageId\"]}}"
						}
					}
				},
				{
					"name": "Delete Streaming Session",
					"value": "Delete Streaming Session",
					"action": "Delete Streaming Session",
					"description": "<p>Deletes streaming session resource.</p> <p>After invoking this operation, use GetStreamingSession to poll the resource until it transitions to a <code>DELETED</code> state.</p> <p>A streaming session will count against your streaming session quota until it is marked <code>DELETED</code>.</p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/streaming-sessions/{{$parameter[\"sessionId\"]}}"
						}
					}
				},
				{
					"name": "Get Streaming Session",
					"value": "Get Streaming Session",
					"action": "Get Streaming Session",
					"description": "<p>Gets StreamingSession resource.</p> <p>Invoke this operation to poll for a streaming session state while creating or deleting a session.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/streaming-sessions/{{$parameter[\"sessionId\"]}}"
						}
					}
				},
				{
					"name": "Delete Studio",
					"value": "Delete Studio",
					"action": "Delete Studio",
					"description": "Delete a studio resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}"
						}
					}
				},
				{
					"name": "Get Studio",
					"value": "Get Studio",
					"action": "Get Studio",
					"description": "Get a studio resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}"
						}
					}
				},
				{
					"name": "Update Studio",
					"value": "Update Studio",
					"action": "Update Studio",
					"description": "<p>Update a Studio resource.</p> <p>Currently, this operation only supports updating the displayName of your studio.</p>",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}"
						}
					}
				},
				{
					"name": "Delete Studio Component",
					"value": "Delete Studio Component",
					"action": "Delete Studio Component",
					"description": "Deletes a studio component resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/studio-components/{{$parameter[\"studioComponentId\"]}}"
						}
					}
				},
				{
					"name": "Get Studio Component",
					"value": "Get Studio Component",
					"action": "Get Studio Component",
					"description": "Gets a studio component resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/studio-components/{{$parameter[\"studioComponentId\"]}}"
						}
					}
				},
				{
					"name": "Update Studio Component",
					"value": "Update Studio Component",
					"action": "Update Studio Component",
					"description": "Updates a studio component resource.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/studio-components/{{$parameter[\"studioComponentId\"]}}"
						}
					}
				},
				{
					"name": "Delete Studio Member",
					"value": "Delete Studio Member",
					"action": "Delete Studio Member",
					"description": "Delete a user from studio membership.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/membership/{{$parameter[\"principalId\"]}}"
						}
					}
				},
				{
					"name": "Get Studio Member",
					"value": "Get Studio Member",
					"action": "Get Studio Member",
					"description": "Get a user's membership in a studio.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/membership/{{$parameter[\"principalId\"]}}"
						}
					}
				},
				{
					"name": "Get Eula",
					"value": "Get Eula",
					"action": "Get Eula",
					"description": "Get EULA.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/eulas/{{$parameter[\"eulaId\"]}}"
						}
					}
				},
				{
					"name": "Get Launch Profile Details",
					"value": "Get Launch Profile Details",
					"action": "Get Launch Profile Details",
					"description": "Launch profile details include the launch profile resource and summary information of resources that are used by, or available to, the launch profile. This includes the name and description of all studio components used by the launch profiles, and the name and description of streaming images that can be used with this launch profile.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/launch-profiles/{{$parameter[\"launchProfileId\"]}}/details"
						}
					}
				},
				{
					"name": "Get Launch Profile Initialization",
					"value": "Get Launch Profile Initialization",
					"action": "Get Launch Profile Initialization",
					"description": "Get a launch profile initialization.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/launch-profiles/{{$parameter[\"launchProfileId\"]}}/init#launchProfileProtocolVersions&launchPurpose&platform"
						}
					}
				},
				{
					"name": "Get Streaming Session Backup",
					"value": "Get Streaming Session Backup",
					"action": "Get Streaming Session Backup",
					"description": "<p>Gets <code>StreamingSessionBackup</code> resource.</p> <p>Invoke this operation to poll for a streaming session backup while stopping a streaming session.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/streaming-session-backups/{{$parameter[\"backupId\"]}}"
						}
					}
				},
				{
					"name": "Get Streaming Session Stream",
					"value": "Get Streaming Session Stream",
					"action": "Get Streaming Session Stream",
					"description": "<p>Gets a StreamingSessionStream for a streaming session.</p> <p>Invoke this operation to poll the resource after invoking <code>CreateStreamingSessionStream</code>.</p> <p>After the <code>StreamingSessionStream</code> changes to the <code>READY</code> state, the url property will contain a stream to be used with the DCV streaming client.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/streaming-sessions/{{$parameter[\"sessionId\"]}}/streams/{{$parameter[\"streamId\"]}}"
						}
					}
				},
				{
					"name": "List Eulas",
					"value": "List Eulas",
					"action": "List Eulas",
					"description": "List EULAs.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/eulas"
						}
					}
				},
				{
					"name": "List Launch Profile Members",
					"value": "List Launch Profile Members",
					"action": "List Launch Profile Members",
					"description": "Get all users in a given launch profile membership.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/launch-profiles/{{$parameter[\"launchProfileId\"]}}/membership"
						}
					}
				},
				{
					"name": "Put Launch Profile Members",
					"value": "Put Launch Profile Members",
					"action": "Put Launch Profile Members",
					"description": "Add/update users with given persona to launch profile membership.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/launch-profiles/{{$parameter[\"launchProfileId\"]}}/membership"
						}
					}
				},
				{
					"name": "List Streaming Session Backups",
					"value": "List Streaming Session Backups",
					"action": "List Streaming Session Backups",
					"description": "Lists the backups of a streaming session in a studio.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/streaming-session-backups"
						}
					}
				},
				{
					"name": "List Studio Members",
					"value": "List Studio Members",
					"action": "List Studio Members",
					"description": "<p>Get all users in a given studio membership.</p> <note> <p> <code>ListStudioMembers</code> only returns admin members.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/membership"
						}
					}
				},
				{
					"name": "Put Studio Members",
					"value": "Put Studio Members",
					"action": "Put Studio Members",
					"description": "Add/update users with given persona to studio membership.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/membership"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "<p>Gets the tags for a resource, given its Amazon Resource Names (ARN).</p> <p>This operation supports ARNs for all resource types in Nimble Studio that support tags, including studio, studio component, launch profile, streaming image, and streaming session. All resources that can be tagged will contain an ARN property, so you do not have to create this ARN yourself.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2020-08-01/tags/{{$parameter[\"resourceArn\"]}}"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Creates tags for a resource, given its ARN.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2020-08-01/tags/{{$parameter[\"resourceArn\"]}}"
						}
					}
				},
				{
					"name": "Start Streaming Session",
					"value": "Start Streaming Session",
					"action": "Start Streaming Session",
					"description": "Transitions sessions from the <code>STOPPED</code> state into the <code>READY</code> state. The <code>START_IN_PROGRESS</code> state is the intermediate state between the <code>STOPPED</code> and <code>READY</code> states.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/streaming-sessions/{{$parameter[\"sessionId\"]}}/start"
						}
					}
				},
				{
					"name": "Start Studio SSO Configuration Repair",
					"value": "Start Studio SSO Configuration Repair",
					"action": "Start Studio SSO Configuration Repair",
					"description": "<p>Repairs the IAM Identity Center configuration for a given studio.</p> <p>If the studio has a valid IAM Identity Center configuration currently associated with it, this operation will fail with a validation error.</p> <p>If the studio does not have a valid IAM Identity Center configuration currently associated with it, then a new IAM Identity Center application is created for the studio and the studio is changed to the <code>READY</code> state.</p> <p>After the IAM Identity Center application is repaired, you must use the Amazon Nimble Studio console to add administrators and users to your studio.</p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/sso-configuration"
						}
					}
				},
				{
					"name": "Stop Streaming Session",
					"value": "Stop Streaming Session",
					"action": "Stop Streaming Session",
					"description": "Transitions sessions from the <code>READY</code> state into the <code>STOPPED</code> state. The <code>STOP_IN_PROGRESS</code> state is the intermediate state between the <code>READY</code> and <code>STOPPED</code> states.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2020-08-01/studios/{{$parameter[\"studioId\"]}}/streaming-sessions/{{$parameter[\"sessionId\"]}}/stop"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Deletes the tags for a resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2020-08-01/tags/{{$parameter[\"resourceArn\"]}}#tagKeys"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /2020-08-01/studios/{studioId}/eula-acceptances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Eulas"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Eulas"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Eulas"
					]
				}
			}
		},
		{
			"displayName": "Eula Ids",
			"name": "eulaIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The EULA ID.",
			"routing": {
				"send": {
					"property": "eulaIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Eulas"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Eulas"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/eula-acceptances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Eula Acceptances"
					]
				}
			}
		},
		{
			"displayName": "Eula Ids",
			"name": "eulaIds",
			"description": "The list of EULA IDs that have been previously accepted.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "eulaIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Eula Acceptances"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results, or null if there are no more results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Eula Acceptances"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Eula Acceptances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Eula Acceptances"
					]
				}
			}
		},
		{
			"displayName": "POST /2020-08-01/studios/{studioId}/launch-profiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A human-readable description of the launch profile.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Launch Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Ec 2 Subnet Ids",
			"name": "ec2SubnetIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Specifies the IDs of the EC2 subnets where streaming sessions will be accessible from. These subnets must support the specified instance types. ",
			"routing": {
				"send": {
					"property": "ec2SubnetIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Launch Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Launch Profile Protocol Versions",
			"name": "launchProfileProtocolVersions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The version number of the protocol that is used by the launch profile. The only valid version is \"2021-03-31\".",
			"routing": {
				"send": {
					"property": "launchProfileProtocolVersions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Launch Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name for the launch profile.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Launch Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Stream Configuration",
			"name": "streamConfiguration",
			"type": "json",
			"default": "{\n  \"clipboardMode\": {},\n  \"ec2InstanceTypes\": {},\n  \"maxSessionLengthInMinutes\": {},\n  \"maxStoppedSessionLengthInMinutes\": {},\n  \"sessionBackup\": {},\n  \"sessionPersistenceMode\": {},\n  \"sessionStorage\": {},\n  \"streamingImageIds\": {},\n  \"volumeConfiguration\": {}\n}",
			"description": "Configuration for streaming workstations created using this launch profile.",
			"routing": {
				"send": {
					"property": "streamConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Launch Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Studio Component Ids",
			"name": "studioComponentIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Unique identifiers for a collection of studio components that can be used with this launch profile.",
			"routing": {
				"send": {
					"property": "studioComponentIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "A collection of labels, in the form of key-value pairs, that apply to this resource.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/launch-profiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Profiles"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The max number of results to return in the response.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Profiles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results, or null if there are no more results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Profiles"
					]
				}
			}
		},
		{
			"displayName": "Principal ID",
			"name": "principalId",
			"description": "The principal ID. This currently supports a IAM Identity Center UserId. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "principalId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Profiles"
					]
				}
			}
		},
		{
			"displayName": "States",
			"name": "states",
			"description": "Filter this request to launch profiles in any of the given states.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "states",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Profiles"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Profiles"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Profiles"
					]
				}
			}
		},
		{
			"displayName": "POST /2020-08-01/studios/{studioId}/streaming-images",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Ec 2 Image ID",
			"name": "ec2ImageId",
			"type": "string",
			"default": "",
			"description": "The ID of an EC2 machine image with which to create this streaming image.",
			"routing": {
				"send": {
					"property": "ec2ImageId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A friendly name for a streaming image resource.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "A collection of labels, in the form of key-value pairs, that apply to this resource.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/streaming-images",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Images"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results, or null if there are no more results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Images"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "owner",
			"description": "Filter this request to streaming images with the given owner",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "owner",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Images"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Images"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Images"
					]
				}
			}
		},
		{
			"displayName": "POST /2020-08-01/studios/{studioId}/streaming-sessions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Ec 2 Instance Type",
			"name": "ec2InstanceType",
			"type": "options",
			"default": "g4dn.xlarge",
			"description": "The EC2 Instance type used for the streaming session.",
			"options": [
				{
					"name": "G 4 Dn Xlarge",
					"value": "g4dn.xlarge"
				},
				{
					"name": "G 4 Dn 2 Xlarge",
					"value": "g4dn.2xlarge"
				},
				{
					"name": "G 4 Dn 4 Xlarge",
					"value": "g4dn.4xlarge"
				},
				{
					"name": "G 4 Dn 8 Xlarge",
					"value": "g4dn.8xlarge"
				},
				{
					"name": "G 4 Dn 12 Xlarge",
					"value": "g4dn.12xlarge"
				},
				{
					"name": "G 4 Dn 16 Xlarge",
					"value": "g4dn.16xlarge"
				},
				{
					"name": "G 3 4 Xlarge",
					"value": "g3.4xlarge"
				},
				{
					"name": "G 3 S Xlarge",
					"value": "g3s.xlarge"
				},
				{
					"name": "G 5 Xlarge",
					"value": "g5.xlarge"
				},
				{
					"name": "G 5 2 Xlarge",
					"value": "g5.2xlarge"
				},
				{
					"name": "G 5 4 Xlarge",
					"value": "g5.4xlarge"
				},
				{
					"name": "G 5 8 Xlarge",
					"value": "g5.8xlarge"
				},
				{
					"name": "G 5 16 Xlarge",
					"value": "g5.16xlarge"
				}
			],
			"routing": {
				"send": {
					"property": "ec2InstanceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Launch Profile ID",
			"name": "launchProfileId",
			"type": "string",
			"default": "",
			"description": "The ID of the launch profile used to control access from the streaming session.",
			"routing": {
				"send": {
					"property": "launchProfileId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Owned By",
			"name": "ownedBy",
			"type": "string",
			"default": "",
			"description": "The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.",
			"routing": {
				"send": {
					"property": "ownedBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Streaming Image ID",
			"name": "streamingImageId",
			"type": "string",
			"default": "",
			"description": "The ID of the streaming image.",
			"routing": {
				"send": {
					"property": "streamingImageId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "A collection of labels, in the form of key-value pairs, that apply to this resource.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/streaming-sessions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Sessions"
					]
				}
			}
		},
		{
			"displayName": "Created By",
			"name": "createdBy",
			"description": "Filters the request to streaming sessions created by the given user.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "createdBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Sessions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results, or null if there are no more results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Sessions"
					]
				}
			}
		},
		{
			"displayName": "Owned By",
			"name": "ownedBy",
			"description": "Filters the request to streaming session owned by the given user",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ownedBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Sessions"
					]
				}
			}
		},
		{
			"displayName": "Session Ids",
			"name": "sessionIds",
			"description": "Filters the request to only the provided session IDs.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sessionIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Sessions"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Sessions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Sessions"
					]
				}
			}
		},
		{
			"displayName": "POST /2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/streams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Session Stream"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Session Stream"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"required": true,
			"description": "The streaming session ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Session Stream"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Session Stream"
					]
				}
			}
		},
		{
			"displayName": "Expiration In Seconds",
			"name": "expirationInSeconds",
			"type": "number",
			"default": 0,
			"description": "The expiration time in seconds.",
			"routing": {
				"send": {
					"property": "expirationInSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Session Stream"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Streaming Session Stream"
					]
				}
			}
		},
		{
			"displayName": "POST /2020-08-01/studios",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Admin Role Arn",
			"name": "adminRoleArn",
			"type": "string",
			"default": "",
			"description": "The IAM role that studio admins will assume when logging in to the Nimble Studio portal.",
			"routing": {
				"send": {
					"property": "adminRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": "A friendly name for the studio.",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio"
					]
				}
			}
		},
		{
			"displayName": "Studio Encryption Configuration",
			"name": "studioEncryptionConfiguration",
			"type": "json",
			"default": "{\n  \"keyType\": {}\n}",
			"description": "Configuration of the encryption method that is used for the studio.",
			"routing": {
				"send": {
					"property": "studioEncryptionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Studio Name",
			"name": "studioName",
			"type": "string",
			"default": "",
			"description": "The studio name that is used in the URL of the Nimble Studio portal when accessed by Nimble Studio users.",
			"routing": {
				"send": {
					"property": "studioName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "A collection of labels, in the form of key-value pairs, that apply to this resource.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Role Arn",
			"name": "userRoleArn",
			"type": "string",
			"default": "",
			"description": "The IAM role that studio users will assume when logging in to the Nimble Studio portal.",
			"routing": {
				"send": {
					"property": "userRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Studios"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results, or null if there are no more results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Studios"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Studios"
					]
				}
			}
		},
		{
			"displayName": "POST /2020-08-01/studios/{studioId}/studio-components",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio Component"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Configuration",
			"name": "configuration",
			"type": "json",
			"default": "{\n  \"activeDirectoryConfiguration\": {\n    \"computerAttributes\": {},\n    \"directoryId\": {},\n    \"organizationalUnitDistinguishedName\": {}\n  },\n  \"computeFarmConfiguration\": {},\n  \"licenseServiceConfiguration\": {},\n  \"sharedFileSystemConfiguration\": {}\n}",
			"description": "The configuration of the studio component, based on component type.",
			"routing": {
				"send": {
					"property": "configuration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Ec 2 Security Group Ids",
			"name": "ec2SecurityGroupIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The EC2 security groups that control access to the studio component.",
			"routing": {
				"send": {
					"property": "ec2SecurityGroupIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Initialization Scripts",
			"name": "initializationScripts",
			"type": "json",
			"default": "[\n  {\n    \"platform\": {},\n    \"runContext\": {},\n    \"script\": {}\n  }\n]",
			"description": "Initialization scripts for studio components.",
			"routing": {
				"send": {
					"property": "initializationScripts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio Component"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name for the studio component.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Runtime Role Arn",
			"name": "runtimeRoleArn",
			"type": "string",
			"default": "",
			"description": "An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ",
			"routing": {
				"send": {
					"property": "runtimeRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Script Parameters",
			"name": "scriptParameters",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "Parameters for the studio component scripts.",
			"routing": {
				"send": {
					"property": "scriptParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Secure Initialization Role Arn",
			"name": "secureInitializationRoleArn",
			"type": "string",
			"default": "",
			"description": "An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.",
			"routing": {
				"send": {
					"property": "secureInitializationRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Subtype",
			"name": "subtype",
			"type": "options",
			"default": "AWS_MANAGED_MICROSOFT_AD",
			"description": "The specific subtype of a studio component.",
			"options": [
				{
					"name": "AWS MANAGED MICROSOFT AD",
					"value": "AWS_MANAGED_MICROSOFT_AD"
				},
				{
					"name": "AMAZON FSX FOR WINDOWS",
					"value": "AMAZON_FSX_FOR_WINDOWS"
				},
				{
					"name": "AMAZON FSX FOR LUSTRE",
					"value": "AMAZON_FSX_FOR_LUSTRE"
				},
				{
					"name": "CUSTOM",
					"value": "CUSTOM"
				}
			],
			"routing": {
				"send": {
					"property": "subtype",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "A collection of labels, in the form of key-value pairs, that apply to this resource.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio Component"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "ACTIVE_DIRECTORY",
			"description": "The type of the studio component.",
			"options": [
				{
					"name": "ACTIVE DIRECTORY",
					"value": "ACTIVE_DIRECTORY"
				},
				{
					"name": "SHARED FILE SYSTEM",
					"value": "SHARED_FILE_SYSTEM"
				},
				{
					"name": "COMPUTE FARM",
					"value": "COMPUTE_FARM"
				},
				{
					"name": "LICENSE SERVICE",
					"value": "LICENSE_SERVICE"
				},
				{
					"name": "CUSTOM",
					"value": "CUSTOM"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Studio Component"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/studio-components",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Studio Components"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The max number of results to return in the response.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Studio Components"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results, or null if there are no more results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Studio Components"
					]
				}
			}
		},
		{
			"displayName": "States",
			"name": "states",
			"description": "Filters the request to studio components that are in one of the given states. ",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "states",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Studio Components"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Studio Components"
					]
				}
			}
		},
		{
			"displayName": "Types",
			"name": "types",
			"description": "Filters the request to studio components that are of one of the given types.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "types",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Studio Components"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Studio Components"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Launch Profile ID",
			"name": "launchProfileId",
			"required": true,
			"description": "The ID of the launch profile used to control access from the streaming session.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Launch Profile ID",
			"name": "launchProfileId",
			"required": true,
			"description": "The ID of the launch profile used to control access from the streaming session.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "PATCH /2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Launch Profile ID",
			"name": "launchProfileId",
			"required": true,
			"description": "The ID of the launch profile used to control access from the streaming session.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A human-readable description of the launch profile.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Launch Profile Protocol Versions",
			"name": "launchProfileProtocolVersions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The version number of the protocol that is used by the launch profile. The only valid version is \"2021-03-31\".",
			"routing": {
				"send": {
					"property": "launchProfileProtocolVersions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name for the launch profile.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Stream Configuration",
			"name": "streamConfiguration",
			"type": "json",
			"default": "{\n  \"clipboardMode\": {},\n  \"ec2InstanceTypes\": {},\n  \"maxSessionLengthInMinutes\": {},\n  \"maxStoppedSessionLengthInMinutes\": {},\n  \"sessionBackup\": {},\n  \"sessionPersistenceMode\": {},\n  \"sessionStorage\": {},\n  \"streamingImageIds\": {},\n  \"volumeConfiguration\": {}\n}",
			"description": "Configuration for streaming workstations created using this launch profile.",
			"routing": {
				"send": {
					"property": "streamConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Studio Component Ids",
			"name": "studioComponentIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Unique identifiers for a collection of studio components that can be used with this launch profile.",
			"routing": {
				"send": {
					"property": "studioComponentIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership/{principalId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "Launch Profile ID",
			"name": "launchProfileId",
			"required": true,
			"description": "The ID of the launch profile used to control access from the streaming session.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "Principal ID",
			"name": "principalId",
			"required": true,
			"description": "The principal ID. This currently supports a IAM Identity Center UserId. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership/{principalId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "Launch Profile ID",
			"name": "launchProfileId",
			"required": true,
			"description": "The ID of the launch profile used to control access from the streaming session.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "Principal ID",
			"name": "principalId",
			"required": true,
			"description": "The principal ID. This currently supports a IAM Identity Center UserId. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "PATCH /2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership/{principalId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "Launch Profile ID",
			"name": "launchProfileId",
			"required": true,
			"description": "The ID of the launch profile used to control access from the streaming session.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "Principal ID",
			"name": "principalId",
			"required": true,
			"description": "The principal ID. This currently supports a IAM Identity Center UserId. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile Member"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Persona",
			"name": "persona",
			"type": "options",
			"default": "USER",
			"description": "The persona.",
			"options": [
				{
					"name": "USER",
					"value": "USER"
				}
			],
			"routing": {
				"send": {
					"property": "persona",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Launch Profile Member"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2020-08-01/studios/{studioId}/streaming-images/{streamingImageId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "Streaming Image ID",
			"name": "streamingImageId",
			"required": true,
			"description": "The streaming image ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/streaming-images/{streamingImageId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "Streaming Image ID",
			"name": "streamingImageId",
			"required": true,
			"description": "The streaming image ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "PATCH /2020-08-01/studios/{studioId}/streaming-images/{streamingImageId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "Streaming Image ID",
			"name": "streamingImageId",
			"required": true,
			"description": "The streaming image ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "A friendly name for a streaming image resource.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Streaming Image"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"required": true,
			"description": "The streaming session ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"required": true,
			"description": "The streaming session ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2020-08-01/studios/{studioId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Studio"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Studio"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Studio"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Studio"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Studio"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Studio"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Studio"
					]
				}
			}
		},
		{
			"displayName": "PATCH /2020-08-01/studios/{studioId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio"
					]
				}
			}
		},
		{
			"displayName": "Admin Role Arn",
			"name": "adminRoleArn",
			"type": "string",
			"default": "",
			"description": "The IAM role that Studio Admins will assume when logging in to the Nimble Studio portal.",
			"routing": {
				"send": {
					"property": "adminRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"description": "A friendly name for the studio.",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio"
					]
				}
			}
		},
		{
			"displayName": "User Role Arn",
			"name": "userRoleArn",
			"type": "string",
			"default": "",
			"description": "The IAM role that Studio Users will assume when logging in to the Nimble Studio portal.",
			"routing": {
				"send": {
					"property": "userRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2020-08-01/studios/{studioId}/studio-components/{studioComponentId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Studio Component"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Studio Component ID",
			"name": "studioComponentId",
			"required": true,
			"description": "The studio component ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Studio Component"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/studio-components/{studioComponentId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Studio Component ID",
			"name": "studioComponentId",
			"required": true,
			"description": "The studio component ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Studio Component"
					]
				}
			}
		},
		{
			"displayName": "PATCH /2020-08-01/studios/{studioId}/studio-components/{studioComponentId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio Component"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Studio Component ID",
			"name": "studioComponentId",
			"required": true,
			"description": "The studio component ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Configuration",
			"name": "configuration",
			"type": "json",
			"default": "{\n  \"activeDirectoryConfiguration\": {\n    \"computerAttributes\": {},\n    \"directoryId\": {},\n    \"organizationalUnitDistinguishedName\": {}\n  },\n  \"computeFarmConfiguration\": {},\n  \"licenseServiceConfiguration\": {},\n  \"sharedFileSystemConfiguration\": {}\n}",
			"description": "The configuration of the studio component, based on component type.",
			"routing": {
				"send": {
					"property": "configuration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Ec 2 Security Group Ids",
			"name": "ec2SecurityGroupIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The EC2 security groups that control access to the studio component.",
			"routing": {
				"send": {
					"property": "ec2SecurityGroupIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Initialization Scripts",
			"name": "initializationScripts",
			"type": "json",
			"default": "[\n  {\n    \"platform\": {},\n    \"runContext\": {},\n    \"script\": {}\n  }\n]",
			"description": "Initialization scripts for studio components.",
			"routing": {
				"send": {
					"property": "initializationScripts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name for the studio component.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Runtime Role Arn",
			"name": "runtimeRoleArn",
			"type": "string",
			"default": "",
			"description": "An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ",
			"routing": {
				"send": {
					"property": "runtimeRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Script Parameters",
			"name": "scriptParameters",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "Parameters for the studio component scripts.",
			"routing": {
				"send": {
					"property": "scriptParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Secure Initialization Role Arn",
			"name": "secureInitializationRoleArn",
			"type": "string",
			"default": "",
			"description": "An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.",
			"routing": {
				"send": {
					"property": "secureInitializationRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Subtype",
			"name": "subtype",
			"type": "options",
			"default": "AWS_MANAGED_MICROSOFT_AD",
			"description": "The specific subtype of a studio component.",
			"options": [
				{
					"name": "AWS MANAGED MICROSOFT AD",
					"value": "AWS_MANAGED_MICROSOFT_AD"
				},
				{
					"name": "AMAZON FSX FOR WINDOWS",
					"value": "AMAZON_FSX_FOR_WINDOWS"
				},
				{
					"name": "AMAZON FSX FOR LUSTRE",
					"value": "AMAZON_FSX_FOR_LUSTRE"
				},
				{
					"name": "CUSTOM",
					"value": "CUSTOM"
				}
			],
			"routing": {
				"send": {
					"property": "subtype",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "ACTIVE_DIRECTORY",
			"description": "The type of the studio component.",
			"options": [
				{
					"name": "ACTIVE DIRECTORY",
					"value": "ACTIVE_DIRECTORY"
				},
				{
					"name": "SHARED FILE SYSTEM",
					"value": "SHARED_FILE_SYSTEM"
				},
				{
					"name": "COMPUTE FARM",
					"value": "COMPUTE_FARM"
				},
				{
					"name": "LICENSE SERVICE",
					"value": "LICENSE_SERVICE"
				},
				{
					"name": "CUSTOM",
					"value": "CUSTOM"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio Component"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Studio Component"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2020-08-01/studios/{studioId}/membership/{principalId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Studio Member"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Studio Member"
					]
				}
			}
		},
		{
			"displayName": "Principal ID",
			"name": "principalId",
			"required": true,
			"description": "The principal ID. This currently supports a IAM Identity Center UserId. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Studio Member"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Studio Member"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Studio Member"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/membership/{principalId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Studio Member"
					]
				}
			}
		},
		{
			"displayName": "Principal ID",
			"name": "principalId",
			"required": true,
			"description": "The principal ID. This currently supports a IAM Identity Center UserId. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Studio Member"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Studio Member"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Studio Member"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/eulas/{eulaId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Eula"
					]
				}
			}
		},
		{
			"displayName": "Eula ID",
			"name": "eulaId",
			"required": true,
			"description": "The EULA ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Eula"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Eula"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/details",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile Details"
					]
				}
			}
		},
		{
			"displayName": "Launch Profile ID",
			"name": "launchProfileId",
			"required": true,
			"description": "The ID of the launch profile used to control access from the streaming session.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile Details"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile Details"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile Details"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/init#launchProfileProtocolVersions&launchPurpose&platform",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile Initialization"
					]
				}
			}
		},
		{
			"displayName": "Launch Profile ID",
			"name": "launchProfileId",
			"required": true,
			"description": "The ID of the launch profile used to control access from the streaming session.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile Initialization"
					]
				}
			}
		},
		{
			"displayName": "Launch Profile Protocol Versions",
			"name": "launchProfileProtocolVersions",
			"required": true,
			"description": "The launch profile protocol versions supported by the client.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "launchProfileProtocolVersions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile Initialization"
					]
				}
			}
		},
		{
			"displayName": "Launch Purpose",
			"name": "launchPurpose",
			"required": true,
			"description": "The launch purpose.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "launchPurpose",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile Initialization"
					]
				}
			}
		},
		{
			"displayName": "Platform",
			"name": "platform",
			"required": true,
			"description": "The platform where this Launch Profile will be used, either Windows or Linux.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "platform",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile Initialization"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile Initialization"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Launch Profile Initialization"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/streaming-session-backups/{backupId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Session Backup"
					]
				}
			}
		},
		{
			"displayName": "Backup ID",
			"name": "backupId",
			"required": true,
			"description": "The ID of the backup.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Session Backup"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Session Backup"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Session Backup"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/streams/{streamId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Session Stream"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"required": true,
			"description": "The streaming session ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Session Stream"
					]
				}
			}
		},
		{
			"displayName": "Stream ID",
			"name": "streamId",
			"required": true,
			"description": "The streaming session stream ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Session Stream"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Session Stream"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Streaming Session Stream"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/eulas",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Eulas"
					]
				}
			}
		},
		{
			"displayName": "Eula Ids",
			"name": "eulaIds",
			"description": "The list of EULA IDs that should be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "eulaIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Eulas"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results, or null if there are no more results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Eulas"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Eulas"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Profile Members"
					]
				}
			}
		},
		{
			"displayName": "Launch Profile ID",
			"name": "launchProfileId",
			"required": true,
			"description": "The ID of the launch profile used to control access from the streaming session.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Profile Members"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The max number of results to return in the response.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Profile Members"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results, or null if there are no more results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Profile Members"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Profile Members"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Profile Members"
					]
				}
			}
		},
		{
			"displayName": "POST /2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Launch Profile Members"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Launch Profile Members"
					]
				}
			}
		},
		{
			"displayName": "Launch Profile ID",
			"name": "launchProfileId",
			"required": true,
			"description": "The ID of the launch profile used to control access from the streaming session.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Launch Profile Members"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Launch Profile Members"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "identityStoreId",
			"type": "string",
			"default": "",
			"description": "The ID of the identity store.",
			"routing": {
				"send": {
					"property": "identityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Launch Profile Members"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Members",
			"name": "members",
			"type": "json",
			"default": "[\n  {\n    \"principalId\": {}\n  }\n]",
			"description": "A list of members.",
			"routing": {
				"send": {
					"property": "members",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Launch Profile Members"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Launch Profile Members"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/streaming-session-backups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Session Backups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results, or null if there are no more results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Session Backups"
					]
				}
			}
		},
		{
			"displayName": "Owned By",
			"name": "ownedBy",
			"description": "The user ID of the user that owns the streaming session.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ownedBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Session Backups"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Session Backups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Streaming Session Backups"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/studios/{studioId}/membership",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Studio Members"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The max number of results to return in the response.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Studio Members"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results, or null if there are no more results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Studio Members"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Studio Members"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Studio Members"
					]
				}
			}
		},
		{
			"displayName": "POST /2020-08-01/studios/{studioId}/membership",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Studio Members"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Studio Members"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Studio Members"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Store ID",
			"name": "identityStoreId",
			"type": "string",
			"default": "",
			"description": "The ID of the identity store.",
			"routing": {
				"send": {
					"property": "identityStoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Studio Members"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Members",
			"name": "members",
			"type": "json",
			"default": "[\n  {\n    \"principalId\": {}\n  }\n]",
			"description": "A list of members.",
			"routing": {
				"send": {
					"property": "members",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Studio Members"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Studio Members"
					]
				}
			}
		},
		{
			"displayName": "GET /2020-08-01/tags/{resourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the resource for which you want to list tags.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /2020-08-01/tags/{resourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the resource you want to add tags to. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "A collection of labels, in the form of key-value pairs, that apply to this resource.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"required": true,
			"description": "The streaming session ID for the <code>StartStreamingSessionRequest</code>.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID for the StartStreamingSessionRequest.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Backup ID",
			"name": "backupId",
			"type": "string",
			"default": "",
			"description": "The ID of the backup.",
			"routing": {
				"send": {
					"property": "backupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "PUT /2020-08-01/studios/{studioId}/sso-configuration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Studio SSO Configuration Repair"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Studio SSO Configuration Repair"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studio ID. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Studio SSO Configuration Repair"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Studio SSO Configuration Repair"
					]
				}
			}
		},
		{
			"displayName": "POST /2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Client Token",
			"name": "X-Amz-Client-Token",
			"description": "Unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don’t specify a client token, the Amazon Web Services SDK automatically generates a client token and uses it for the request to ensure idempotency.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Client-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"required": true,
			"description": "The streaming session ID for the <code>StopStreamingSessionRequest</code>.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Studio ID",
			"name": "studioId",
			"required": true,
			"description": "The studioId for the StopStreamingSessionRequest.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Volume Retention Mode",
			"name": "volumeRetentionMode",
			"type": "options",
			"default": "RETAIN",
			"description": "Adds additional instructions to a streaming session stop action to either retain the EBS volumes or delete the EBS volumes.",
			"options": [
				{
					"name": "RETAIN",
					"value": "RETAIN"
				},
				{
					"name": "DELETE",
					"value": "DELETE"
				}
			],
			"routing": {
				"send": {
					"property": "volumeRetentionMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Streaming Session"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2020-08-01/tags/{resourceArn}#tagKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "Identifies the Amazon Resource Name(ARN) key from which you are removing tags. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"required": true,
			"description": "One or more tag keys. Specify only the tag keys, not the tag values.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "tagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
];
