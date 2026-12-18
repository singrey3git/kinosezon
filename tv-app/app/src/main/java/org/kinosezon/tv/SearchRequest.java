package org.kinosezon.tv;

import android.content.Context;
import android.content.SharedPreferences;

final class SearchRequest {
    private static final String PREFS = "search_automation";
    private static final String KEY_PACKAGE = "package";
    private static final String KEY_QUERY = "query";
    private static final String KEY_CREATED_AT = "created_at";

    final String packageName;
    final String query;
    final long createdAt;

    private SearchRequest(String packageName, String query, long createdAt) {
        this.packageName = packageName;
        this.query = query;
        this.createdAt = createdAt;
    }

    static void save(Context context, String packageName, String query) {
        preferences(context).edit()
            .putString(KEY_PACKAGE, packageName)
            .putString(KEY_QUERY, query)
            .putLong(KEY_CREATED_AT, System.currentTimeMillis())
            .apply();
    }

    static SearchRequest load(Context context) {
        SharedPreferences prefs = preferences(context);
        String packageName = prefs.getString(KEY_PACKAGE, "");
        String query = prefs.getString(KEY_QUERY, "");
        long createdAt = prefs.getLong(KEY_CREATED_AT, 0);
        if (packageName.isEmpty() || query.isEmpty() || createdAt == 0) return null;
        return new SearchRequest(packageName, query, createdAt);
    }

    boolean isExpired(long lifetimeMs) {
        return System.currentTimeMillis() - createdAt > lifetimeMs;
    }

    static void clear(Context context) {
        preferences(context).edit().clear().apply();
    }

    private static SharedPreferences preferences(Context context) {
        return context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }
}
