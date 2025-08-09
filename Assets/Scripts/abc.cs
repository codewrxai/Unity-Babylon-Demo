#if UNITY_EDITOR
using System;
using UnityEditor;
using UnityEngine;

/**
 * Editor Script Component
 * @class Abc
 */
[Babylon(Class="PROJECT.Abc"), AddComponentMenu("Scripts/My Project/abc")]
public class abc : EditorScriptComponent
{
    /* Add Editor Properties To Script Component */
    // Example: [Tooltip("Example hello world property")]
    // Example: [Auto] public string helloWorld = "Hello World";

	/* [Serializable, HideInInspector] public string exportProperty = null; */
    public override void OnUpdateProperties(Transform transform, SceneExporterTool exporter)
    {
        // Example: this.helloWorld = "Update Hello World";
    }
}

/**
 * Optional Script Component Custom Editor Class
 */
[CustomEditor(typeof(abc)), CanEditMultipleObjects]
public class abcEditor : Editor
{
    public void OnEnable()
    {
        abc owner = (abc)target;
    }
    public override void OnInspectorGUI()
    {
        base.OnInspectorGUI();
    }
}
#endif