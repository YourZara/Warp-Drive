package com.myzara.warpdrive;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.util.Base64;
import android.view.HapticFeedbackConstants;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/** Local-only bridge. Exports to a destination explicitly chosen by the player. */
@CapacitorPlugin(name = "WarpDevice")
public class WarpDevicePlugin extends Plugin {
    @PluginMethod
    public void haptic(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            getActivity().getWindow().getDecorView().performHapticFeedback(
                HapticFeedbackConstants.KEYBOARD_TAP
            );
            call.resolve();
        });
    }

    @PluginMethod
    public void exportFile(PluginCall call) {
        String mime = call.getString("mime", "");
        String name = call.getString("name", "");
        String data = call.getString("data", "");
        if (!name.matches("[A-Za-z0-9_.-]{1,120}") ||
            !(mime.equals("application/json") || mime.equals("image/png")) ||
            data.isEmpty() || data.length() > 24 * 1024 * 1024) {
            call.reject("Invalid file");
            return;
        }
        if ((mime.equals("application/json") && !name.endsWith(".json")) ||
            (mime.equals("image/png") && !name.endsWith(".png"))) {
            call.reject("Unexpected file extension");
            return;
        }
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType(mime);
        intent.putExtra(Intent.EXTRA_TITLE, name);
        try {
            startActivityForResult(call, intent, "exportResult");
        } catch (Exception e) {
            call.reject("Could not open Android file picker", e);
        }
    }

    @ActivityCallback
    private void exportResult(PluginCall call, ActivityResult result) {
        if (call == null) return;
        JSObject response = new JSObject();
        if (result.getResultCode() != Activity.RESULT_OK || result.getData() == null) {
            response.put("saved", false);
            call.resolve(response);
            return;
        }
        Uri uri = result.getData().getData();
        if (uri == null) {
            call.reject("No destination selected");
            return;
        }
        try {
            String mime = call.getString("mime", "");
            String data = call.getString("data", "");
            byte[] bytes = mime.equals("image/png") ?
                Base64.decode(data, Base64.DEFAULT) : data.getBytes(StandardCharsets.UTF_8);
            try (OutputStream stream = getContext().getContentResolver().openOutputStream(uri, "w")) {
                if (stream == null) throw new IllegalStateException("Cannot open destination");
                stream.write(bytes);
            }
            response.put("saved", true);
            call.resolve(response);
        } catch (Exception e) {
            call.reject("Could not write file", e);
        }
    }
}
